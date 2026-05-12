import { ServicoNotificacao } from '../src/servicoNotificacao.js';
import { jest } from '@jest/globals';

describe('ServicoNotificacao', () => {
  test('deve chamar o gateway de email com os dados corretos', async () => {

    //  Criar mock do gateway
    const mockGateway = {
      enviar: jest.fn().mockResolvedValue(true)
    };

    //  Injetar mock via construtor (DIP)
    const servico = new ServicoNotificacao(mockGateway);

    const usuario = {
      email: 'teste@email.com'
    };

    //  Executar método
    await servico.enviarBoasVindas(usuario);

    //  Verificar chamada
    expect(mockGateway.enviar).toHaveBeenCalledWith(
      'teste@email.com',
      'Bem-vindo!'
    );

    // (opcional, mas deixa mais robusto)
    expect(mockGateway.enviar).toHaveBeenCalledTimes(1);
  });
});