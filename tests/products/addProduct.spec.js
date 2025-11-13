const pactum = require('pactum');
const { productSchema } = require('../../contract/productContract');

describe('ADD PRODUCT', () => {
  it('should add a product', async () => {
    await pactum.spec()
      .post('/product/addProduct')
      .withBody({
        name: "Produto XPTO",
        price: 99.90,
        categoryId: 1
      })
      .expectStatus(201)
      .expectJsonMatch(productSchema);
  });
});
