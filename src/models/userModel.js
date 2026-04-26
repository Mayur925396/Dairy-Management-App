import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import validation from 'validator';
import { decrypt, encrypt } from '../utils/encryption-decryption.js';

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'First name is required!'],
        trim: true,
        minLength: [2, "First name should be atleast 2 char long!"]
    },
    lastName: {
        type: String,
        required: [true, 'Last name is required!'],
        trim: true,
        minLength: [2, "Last name should be atleast 2 char long!"]
    },
    mobile: {
        type: String,
        required: [true, 'Mobile no is required!'],
        unique: true,
        trim: true,
        validate: [{ validator: (value) => validation.isMobilePhone(value, 'en-IN'), message: 'Enter valid mobile number!' },
        { validator: (value) => /^(\+91[\-\s]?)?[6-9]\d{9}$/.test(value), message: 'Mobile number should be 10 digits' }
        ]
    },
    email: {
        type: String,
        trim: true,
        unique: true,
        validate: [validation.isEmail, "Invalid Email Id!"]
    },
    address: {
        village: {
            type: String,
            required: [true, 'Village is required!'],
            trim: true,
        },
        city: {
            type: String,
            trim: true
        },
        district: {
            type: String,
            trim: true
        },
        pincode: {
            type: String,
            required: [true, 'Pincode is required!'],
            trim: true
        }
    },

    role: {
        type: String,
        enum: ['FARMER', 'ADMIN', 'ACCOUNTANT'],
        default: 'FARMER'
    },
    bankDetails: {
        accountNumber: {
            type: String,
            select: false,
            trim: true
        },
        ifscCode: {
            type: String,
            select: false,
            trim: true,
            validate: {
                validator: v => {
                    if (!v) return true;
                    if (v.includes(':')) return true;
                    return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v);
                }
            }
        },
        bankName: {
            type: String,
            trim: true,
        },
        branch: {
            type: String,
            trim: true
        }
    },
    password: {
        type: String,
        required: [true, 'Password is required!'],
        trim: true,
        select: false,
        validate: [{
            validator: (value) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,20}$/.test(value), message: `Password must be 8–20 characters long and include at least:
• One uppercase letter (A–Z)
• One lowercase letter (a–z)
• One number (0–9)
• One special character (@$!%*?&)`
        }]
    },
    date: {
        type: Date,
        default: Date.now
    }

}, {
    timestamps: true,
})

userSchema.pre('save', async function () {
    if (this.isModified('password')) {
        this.password = await bcryptjs.hash(this.password, 10);
    }

    // Encrypt account number
    const isEncrypted = (val) => val.includes(':');
    if (this.isModified('bankDetails.accountNumber') &&
        this.bankDetails?.accountNumber &&
        !isEncrypted(this.bankDetails.accountNumber)) {
        this.bankDetails.accountNumber = encrypt(this.bankDetails.accountNumber);
    }

    // Encrypt IFSC
    if (this.isModified('bankDetails.ifscCode') &&
        this.bankDetails?.ifscCode &&
        !isEncrypted(this.bankDetails.ifscCode)) {
        this.bankDetails.ifscCode = encrypt(this.bankDetails.ifscCode);
    }
})



userSchema.methods.comparePassword = async function (password) {
    return await bcryptjs.compare(password, this.password)
}


userSchema.methods.getDecryptedBankDetails = function () {
    return {
        accountNumber: this.bankDetails?.accountNumber
            ? decrypt(this.bankDetails.accountNumber)
            : null,
        ifscCode: this.bankDetails?.ifscCode
            ? decrypt(this.bankDetails.ifscCode)
            : null,
    };
};
const user = mongoose.model('User', userSchema);
export default user;