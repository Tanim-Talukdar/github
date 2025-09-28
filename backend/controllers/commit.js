import path from 'path';
import fs from "fs/promises";
import { wrapAsync } from '../utils/wrapAsync.js';
import { v4 as uuidv4 } from 'uuid';

const commitRepo = async (message) => {
    const repoPath = path.resolve(process.cwd(), ".apnaGit")
    const stagedpath = path.join(repoPath, "staging");
    const commitpath = path.join(repoPath, "commits");
    const commitId = uuidv4();
    const commitDir = path.join(commitpath, commitId);
    await fs.mkdir(commitDir,{recursive: true});
    
    const files = await fs.readdir(stagedpath);
    for(const file of files){
        await fs.copyFile(path.join(stagedpath, file), path.join(commitDir, file));
    }
    
    await fs.writeFile(path.join(commitDir, "commit.json"), JSON.stringify({message, date:new Date().toISOString}));
    
    console.log(`commit added ${commitId} successfully with message : ${message}`)
}

export const safeCommitRepo = wrapAsync(commitRepo)