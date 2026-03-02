import { useEffect, useState } from 'react';
import { api } from '../../Services/api';

export function Fornecedor() {
  const [fornecedor, setFornecedor] = useState([]);

  useEffect(() => {
    api.get('/fornecedor')
      .then((res) => {
        // AQUI ESTAVA O ERRO: Agora está setFornecedor e não setClientes
        setFornecedor(res.data);
      })
      .catch((err) => {
        console.error("Erro ao buscar fornecedores:", err);
      });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6 text-green-800">Estoque de Fornecedores - AGROVIDA</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {fornecedor.length > 0 ? (
          fornecedor.map((forn) => (
            <div key={forn.id} className="p-4 border rounded-lg shadow-md bg-white border-l-8 border-l-green-600">
              <h3 className="font-bold text-lg text-gray-700">{forn.nome}</h3>
              <p className="text-gray-500">Cidade: {forn.cidade}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 italic">Carregando fornecedores...</p>
        )}
      </div>
    </div>
  );
}