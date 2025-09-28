import path from 'path';
import fs from "fs/promises";
import { wrapAsync } from '../utils/wrapAsync.js';

const pushRepo = async () => {
    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    const commitPath = path.join(repoPath, "commits");
    const pushPath = path.join(repoPath, "push"); // folder to save pushed commits
    const pushedMetaFile = path.join(pushPath, "pushed.json");

    // Ensure push folder exists
    await fs.mkdir(pushPath, { recursive: true });

    // Load pushed metadata if it exists
    let pushed = {};
    try {
        const data = await fs.readFile(pushedMetaFile, "utf-8");
        pushed = JSON.parse(data);
    } catch {
        pushed = {};
    }

    // Read all commit directories
    const commitDirs = await fs.readdir(commitPath);

    for (const commitDir of commitDirs) {
        // Skip commits already pushed
        if (pushed[commitDir]) continue;

        const currentCommitPath = path.join(commitPath, commitDir);
        const currentPushPath = path.join(pushPath, commitDir);

        // Make folder for this commit in push folder
        await fs.mkdir(currentPushPath, { recursive: true });

        // Copy all files from commit folder
        const files = await fs.readdir(currentCommitPath);
        for (const file of files) {
            const src = path.join(currentCommitPath, file);
            const dest = path.join(currentPushPath, file);
            await fs.copyFile(src, dest);
        }

        // Track push time for this commit
        pushed[commitDir] = {
            pushedAt: new Date().toISOString()
        };
    }

    // Save updated pushed metadata
    await fs.writeFile(pushedMetaFile, JSON.stringify(pushed, null, 2));

    console.log("All new commits pushed successfully!");
};

export const safePushRepo = wrapAsync(pushRepo);
