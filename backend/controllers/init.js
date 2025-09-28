import path from 'path';
import fs from "fs/promises";
import { wrapAsync } from '../utils/wrapAsync.js';



export const initRepo = async (argv) => {
    const repoPath = path.resolve(process.cwd(), ".apnaGit")
    const commitspath = path.join(repoPath, "commits");

    await fs.mkdir(repoPath, {recursive: true});
    await fs.mkdir(commitspath, {recursive: true});
    await fs.writeFile(
        path.join(repoPath, "config.json"),
        JSON.stringify({ bucket: process.env.S3_BUCKET })
    )
    console.log("Repo initialised")
}

export const safeInitRepo = wrapAsync(initRepo);