
import sitemap from "nextjs-sitemap-generator"
import path from "path" 
import * as fs from 'fs'

export default function handler(req: any, res: any) {
    if (req.method === 'GET') {
        const fullPath = path.resolve('.')
        const outputDir = "public/"



        if (!fs.existsSync(outputDir))
            fs.mkdirSync(outputDir)

        try {
            sitemap({
                baseUrl: `https://clashoftheclaws.com`,
                pagesDirectory: fullPath + "/.next/server/pages",
                targetDirectory: outputDir,
                ignoredExtensions: ["tsx", "map"],
                ignoredPaths: ["administrator"]
            })
            
                .then(() => {
                    const fileBuffer = fs.readFileSync(`./${outputDir}sitemap.xml`)
                    res.writeHead(200, {'Content-Type': 'text/xml'})
                    res.write(fileBuffer)
                    res.end();
                })
                .catch((e: any) => res.status(500).json({message: `Error: ${e} kkk`}))
        } catch (e) {
            console.log("Error sitemap-->", e)
            res.status(500).json({message: 'sitemap could not be created'})
        }
    } else {
        console.log("Error sitemap--->")
        res.status(500).json({message: 'unsupported request'})
    }
}
