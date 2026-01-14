function procesarPedidos_ES5() {
  console.log('=== ES5 con un Bug ===');

  for (var i = 0; i <= 3; i++) {
    setTimeout(function () {
      // cuando esto se ejecute (despues de 100ms), el loop ya terminó (i es 4)
      console.log('Pedido ' + i + ' procesado.');
    }, 100);
  }
}

procesarPedidos_ES5();

function procesarPedidos_ES6() {
  // 1. Usar const para una lista de pedidos
  const pedidos = [1, 2, 3];

  // Usar let para el iterador i
  // garantizar que una nueva variable i se crea con un nuevo valor en cada iteración del bucle
  // esto corrige el problema de scope
  for (let i = 0; i < pedidos.length; i++) {
    // Mismo setTimeout pero con arrow Function
    setTimeout(() => {
      // pedidos[i] captura el valor correcto de i
      // para esta iteración especifica gracias a let
      console.log(`Pedido ${pedidos[i]} procesado con éxito.`);
    }, 100);
  }
}

procesarPedidos_ES6();
