import { Account , ID } from "appwrite";
import client from "./config";

class AuthService {
    account;

    constructor() {
        this.account = new Account(client);
    }

        async createAccount({ name, email, password, }) {
        try {
            const userAccount = await this.account.create(
                ID.unique(),
                email,
                password,
                name
            );

            if (userAccount) {
                // Login immediately after signup
                await this.login({ email, password });

                return userAccount;
            }

            return null;
        } catch (error) {
            console.error("Create Account Error:", error);
            throw error;
        }
    }

    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(
                email,
                password
            );
        } catch (error) {
            console.error("Login Error:", error);
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite :: getCurrentUser :: error", error);
            return null;
        }
    }

async logout() {
    try {
        return await this.account.deleteSession("current");
    } catch (error) {
        console.error("Logout Error:", error);
        throw error;
    }
}
}

const authService = new AuthService();

export default authService;