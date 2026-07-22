// That backend exists on Appwrite's servers, but your React app doesn't know it exists yet.
// config.js is where you tell your React app:
// "Connect to this Appwrite project."


// Client is the connection object that knows which Appwrite server and project your app should talk to.


// Client → Connects to your Appwrite project.
// Account → Manages users (signup, login, logout, current user).
// Databases → Stores and retrieves your application data (analyses).
import { Client } from "appwrite";
import conf from "../conf/conf";

const client = new Client();

client
    .setEndpoint(conf.appwriteUrl)
    .setProject(conf.appwriteProjectId);

export default client;