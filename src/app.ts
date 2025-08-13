import * as http from 'http';

import {getEpisodesList, getFilterEpisodes} from './controllers/podcasts-controllers';
import { Routes } from './routes/routes';
import { httpMethod } from './utils/http-methods';

export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {
    const baseUrl = request.url?.split("?")[0] || "";
    
    //listar podasts
    if (request.method === httpMethod.GET && baseUrl === Routes.LIST) {
        await getEpisodesList(request, response)
    }
    //filtrar podcasts
    if (request.method === httpMethod.GET && baseUrl === Routes.EPISODE) {
        await getFilterEpisodes(request, response)
    }
}