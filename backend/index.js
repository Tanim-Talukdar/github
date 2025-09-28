import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { initRepo, safeInitRepo } from "./controllers/init.js";
import { safeAddRepo } from "./controllers/add.js";
import { safeCommitRepo } from "./controllers/commit.js";
import { safePushRepo } from "./controllers/push.js";

const argv = yargs(process.argv.slice(2)).argv;

yargs(hideBin(process.argv))
    .command("init", "initialize a new repository",{}, safeInitRepo)
    .command("add <file>", "add a file to the repo",(yargs)=>{
        yargs.positional("file", {
            describe: "File to add to the Staging area",
            type: "string",
        });
    }, async (argv) => {
        await safeAddRepo(argv.file)
    })
    .command("commit <message>", "commit the staged files",(yargs)=>{
        yargs.positional("message", {
            describe: "Commit message",
            type: "string",
        });
    }, (argv) => {safeCommitRepo(argv.message)})
    .command("push", "Push commits to S3",{}, async () => { await safePushRepo() })
    .command("init", "Pull commits from S3",{}, initRepo)
    .command("revert <commitID>", "Revert to a specific commit",(yargs)=>{
        yargs.positional("commitID", {
            describe: "comit ID to revert to",
            type: "string",
        });
    }, initRepo)
    .demandCommand(1, "You need atleast one command")
    .help()
    .argv;