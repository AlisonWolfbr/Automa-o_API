const pactum = require('pactum');

describe('EDIT PRODUCT', () => {
  it('should edit a product', async () => {
    await pactum.spec()
      .put('/product/editProduct/1')
      .withBody({
        name: "Produto Atualizado",
        price: 199.90
      })
      .expectStatus(200);
  });
});
