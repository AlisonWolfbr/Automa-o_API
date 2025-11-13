const pactum = require('pactum');

describe('DELETE PRODUCT', () => {
  it('should delete product', async () => {
    await pactum.spec()
      .delete('/product/deleteProduct/1')
      .expectStatus(200);
  });
});
