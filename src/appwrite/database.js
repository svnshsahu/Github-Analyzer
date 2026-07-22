import { Databases, ID, Query } from "appwrite";
import client from "./config";
import conf from "../conf/conf";

class DatabaseService {
    databases;

    constructor() {
        this.databases = new Databases(client);
    }

    // Save a GitHub AI analysis
async saveAnalysis({
    userId,
    githubUsername,
    profileName,
    avatarURL,
    updatedAtGit,
    analysis,
}) {
    try {

        // Fetch all analyses of the user (newest first)
        const existingAnalyses = await this.databases.listDocuments(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            [
                Query.equal("userId", userId),
                Query.orderDesc("$createdAt"),
            ]
        );

        // Keep only the latest 15 analyses
        if (existingAnalyses.documents.length >= 15) {

            const oldestAnalysis =
                existingAnalyses.documents[existingAnalyses.documents.length - 1];

            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                oldestAnalysis.$id
            );

        }

        // Save the new analysis
        return await this.databases.createDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            ID.unique(),
            {
                userId,
                githubUsername,
                profileName,
                avatarURL,
                updatedAtGit,
                analysis,
            }
        );

    } catch (error) {

        console.error("Save Analysis Error:", error);
        throw error;

    }
}

    // Get all analyses of the logged-in user
    async getUserAnalyses(userId) {
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                [
                    Query.equal("userId", userId),
                    Query.orderDesc("$createdAt"),
                ]
            );
        } catch (error) {
            console.error("Get Analyses Error:", error);
            throw error;
        }
    }

    // Get a single analysis by document ID
    async getAnalysis(documentId) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                documentId
            );
        } catch (error) {
            console.error("Get Analysis Error:", error);
            throw error;
        }
    }

    // Delete an analysis
    async deleteAnalysis(documentId) {
        try {
            return await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                documentId
            );
        } catch (error) {
            console.error("Delete Analysis Error:", error);
            throw error;
        }
    }
}

const databaseService = new DatabaseService();

export default databaseService;