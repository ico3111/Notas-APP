"use client";

import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { fetchNotas, addNota } from "./../api/notas";

interface Nota {
  titulo: string;
  texto: string;
}

const Home = () => {
  const [notas, setNotas] = useState<Nota[]>([]);
  const [titulo, setTitulo] = useState<string>("");
  const [texto, setTituloexto] = useState<string>("");

  // Carrega notas ao carregar a pagina
  useEffect(() => {
    const carregarNotas = async () => {
      try {
        const data = await fetchNotas();
        console.log(data);
        setNotas(data);
      } catch (err) {
        console.error("Erro ao buscar notas:", err);
      }
    };

    carregarNotas();
  }, []);

  // Grava no estado o valor atual do input 'titulo'
  const handleTituloChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitulo(e.target.value);
  };

  // Grava no estado o valor atual do input 'texto'
  const handleTextoChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setTituloexto(e.target.value);
  };


  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!titulo || !texto) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    try {
      const savedNota = await addNota({ titulo, texto }); // salva no backend
      setNotas([...notas, { titulo, texto }]); // atualiza o estado com a nota salva
      setTitulo("");
      setTituloexto("");
    } catch (err) {
      console.error("Erro ao salvar nota:", err);
      alert("Não foi possível salvar a nota.");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-center mb-6">
        <h1 className="text-5xl">~ Notas ~</h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto mb-6 p-4 border rounded shadow"
      >
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Título:</label>
          <input
            type="text"
            value={titulo}
            onChange={handleTituloChange}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-semibold">Descrição:</label>
          <textarea
            value={texto}
            onChange={handleTextoChange}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Adicionar Nota
        </button>
      </form>

      <div className="max-w-3xl mx-auto">
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-green-900">
              <th className="border px-4 py-2">Título</th>
              <th className="border px-4 py-2">Descrição</th>
            </tr>
          </thead>
          <tbody>
            {notas.map((nota, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">{nota.titulo}</td>
                <td className="border px-4 py-2">{nota.texto}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;