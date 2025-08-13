import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcast-repository";
import { statusCode } from "../utils/status-codes";

export const serviceListEpisodes = async (): Promise<PodcastTransferModel> => {
        //definição da interface de retorno/defino o contrato
        let responseFormat: PodcastTransferModel = {
                statusCode: 0,
                body: []
        };

        //busca dos dados        
        const data = await repositoryPodcast();

        //verificação de conteúdo/verifico o tipo de retorno
        responseFormat = {
                statusCode: data.length !== 0 ? statusCode.OK : statusCode.NO_CONTENT,
                body: data
        };

        return responseFormat;
}