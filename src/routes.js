/*
    Tipos de Request:
        GET = Consulta
        POST = Cadastro
        PUT = Alteração
        DELETE = remove
*/

import express from 'express';
import controllerProd from './controllers/controllerProd.js';
import controllerUsers from './controllers/controllerUsers.js';

const routes = express.Router();

routes.get('/', controllerProd.raiz);
routes.get('/produtos', controllerProd.consulta);

routes.post('/produtos', controllerProd.cadastro);
routes.put('/produtos/:codpro', controllerProd.updatePro);
routes.delete('/produtos/:codpro', controllerProd.deleteFor);

routes.get('/listusers',controllerUsers.searchUsersAll);
routes.post('/createuser',controllerUsers.createUser);
routes.post('/userauth',controllerUsers.authUser);

export default routes;


