import fs from "fs";
import path from "path";

import { PodcastModel } from "../models/interface-model";

const pathData = path.join(__dirname, "podcast.json");

export const repositoryPodcast = async (podcastName?: string): Promise<PodcastModel[]> => {
    const rawData = fs.readFileSync(pathData, "utf-8");
    let jsonFile = JSON.parse(rawData)
    
    if (podcastName) {
        jsonFile = jsonFile.filter(
            (podcast: PodcastModel) => podcast.podcastName === podcastName
        );
    }

    return jsonFile;
}