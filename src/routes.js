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
import auth from './middleware/authorization.js';

const routes = express.Router();

routes.get('/', controllerProd.raiz);
routes.get('/produtos', controllerProd.consulta);

routes.post('/produtos', auth.authorization ,controllerProd.cadastro);
routes.put('/produtos/:codpro', auth.authorization, controllerProd.updatePro);
routes.delete('/produtos/:codpro', auth.authorization, controllerProd.deleteFor);

routes.get('/listusers',controllerUsers.searchUsersAll);
routes.post('/createuser',controllerUsers.createUser);
routes.post('/userauth',controllerUsers.authUser);

export default routes;


