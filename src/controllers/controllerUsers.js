import db from '../database/db.js';
import bcrypt  from 'bcrypt';
import jwt from 'jsonwebtoken';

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
    
    async authUser(req, res){
       try {

            const { email } = req.body;
            const { senha } = req.body;

            if ( email == undefined || senha == undefined){
                return res.status(401).send({mensagem:'Error de requisição - requisição sem senha ou email !!'});
            }
            const [ result ] = await db('usuarios').where({ email });

            if ( result != undefined ){
                bcrypt.compare(senha, result.senha, (error, respok)=>{
                    if(error){
                        return res.status(401).send({mensagem:'Falha na autenticação - error interno do bcrypt !!'});
                    }
                    if(respok){
                        const token = jwt.sign({
                            id:result.id,
                            nome:result.nome,
                            level:result.level
                        },process.env.loginKey,{ expiresIn:'1h' })

                        return res.status(200).send({
                            token:token,
                            msg:'Autenticação realizada com sucesso !!!'
                        })
                    }else{
                        return res.status(401).send({mensagem:'Falha na autenticação - Senha incorreta !!!'});
                    }
                });
            }else{
                return res.status(401).send({mensagem:'Falha na autenticação - e-mail incorreto !!!'});
            }
        } catch (error) {
                console.log(error);
        }
    },
}
