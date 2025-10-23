const express = require('express');
const app = express();
const PORT = 8081; // Ou a porta de sua preferência

const fs = require("fs");

app.get("/produtos", (req, res)=>{
try {
    //lendo o arquivo json
     const data = fs.readFileSync("./produtos.json", "utf-8");
     //transformar o arquivo json em objeto js
     let produtos = JSON.parse(data);
     const{nomeProduto, precoMaximo, precoMinimo} = req.query;
    
     // toLowerCase ve tudo em minuscula, o include permite que use apenas uma palavra do nomeProduto ou uma parte da palavra tipo note
     if(nomeProduto){
        produtos = produtos.filter(produto => produto.nome.toLowerCase() .includes(nomeProduto.toLowerCase()));
     }

     if(precoMinimo){
        if(precoMinimo == "" || isNaN(precoMinimo)){
           return res.status(404).send(`preco invalido`);
         }
         produtos = produtos.filter(produto => produto.preco >= precoMinimo);
     }

     if(precoMaximo){
         if(precoMaximo == "" || isNaN(precoMaximo)){
           return res.status(404).send(`preco invalido`);
         }
         produtos = produtos.filter(produto => produto.preco <= precoMaximo);
     }
                
        res.status(200).json(produtos);
} catch (error) {
   console.error("Erro ao ler o arquivo json: ", error);
   res.status(500).json({error: "Erro interno no servidor ao processar os produtos!"});
}

}

)

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta 8081: http://localhost:${PORT}`);
});