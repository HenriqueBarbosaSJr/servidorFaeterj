import db from '../database/db.js';
import bcrypt  from 'bcrypt';

export default {
    async createUser(req, res){
        try {
            const { nome, email, level } = req.body;
            const senha = await bcrypt.hash(req.body.senha, 10);

            await db('usuarios').insert({
                nome,
                email,
                senha,
                level
            });
            return res.status(201).send();

        } catch (error) {
            console.error(error);
            return res.status(400).json({ erro: '400 Bad Request - Erro ao cadastrar usuário!!' });
        }
    },
    async searchUsersAll(req, res){

        const results = await db('usuarios');
        
        return res.send(results);
    },

}
