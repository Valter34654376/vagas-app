import styled from 'styled-components';

export const Cabecalho = styled.header`
  background-color: #282c34;
  padding: 20px;
  color: white;
  text-align: center;
`;

export const Hero = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
`;

export const Formulario = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 20px 0;

  input, button {
    padding: 10px;
    font-size: 16px;
  }
`;

export const ListaVagas = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;

export const Vaga = styled.div`
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 5px;
  background-color: #f9f9f9;
`;
