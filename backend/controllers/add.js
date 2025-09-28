import path from 'path';
import fs from "fs/promises";
import { wrapAsync } from '../utils/wrapAsync.js';



const addRepo = async (filepath) => {
    const repoPath = path.resolve(process.cwd(), ".apnaGit")
    const stagingpath = path.join(repoPath, "staging");

    await fs.mkdir(stagingpath, {recursive: true});
    const filename = path.basename(filepath);
    fs.copyFile(filepath, path.join(stagingpath, filename));

    console.log(`added ${filename} successfully`)
}

export const safeAddRepo = wrapAsync(addRepo)