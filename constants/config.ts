// Configurações da aplicação
export const WHATSAPP_NUMBER = '5521981315814'; // Substitua pelo número real da lanchonete

interface UserData {
    name: string;
    phone: string;
    address: string;
    neighborhood: string;
    complement?: string;
}

export const APP_CONFIG = {
  whatsapp: {
    phone: WHATSAPP_NUMBER,
    messageTemplate: (items: Array<{ quantity: number; name: string; price: number }>, total: number, userData?: UserData) => {
      let message = `Olá! Gostaria de fazer um pedido:\n\n${items.map(item => 
        `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2)}`
      ).join('\n')}\n\n*Total: R$ ${total.toFixed(2)}*`;

      if (userData) {
          message += `\n\n*Dados para Entrega:*\nNome: ${userData.name}\nTelefone: ${userData.phone}\nEndereço: ${userData.address}\nBairro: ${userData.neighborhood}`;
          if (userData.complement) {
              message += `\nComplemento: ${userData.complement}`;
          }
      }

      return message;
    }
  }
};
