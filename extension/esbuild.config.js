const esbuild = require("esbuild");

const watch = process.argv.includes("--watch");

const ctx = {
    entryPoints: {        
        content: "src/content/index.ts",
        popup: "src/popup/popup.ts",
        background: "src/background/index.ts",
        options: "src/options/options.ts"
    },

    bundle: true,

    outdir: "dist",

    platform: "browser",

    format: "esm",

    sourcemap: true,

    target: "es2022"
};

async function build() {

    if (watch) {

        const context = await esbuild.context(ctx);

        await context.watch();

        console.log("Watching...");

        return;
    }

    await esbuild.build(ctx);

    console.log("Build completed.");

}

build();