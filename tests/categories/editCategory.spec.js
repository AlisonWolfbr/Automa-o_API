const pactum = require('pactum');

describe('EDIT CATEGORY', () => {
  it('should edit a category', async () => {
    await pactum.spec()
      .put('/category/editCategory/1')
      .withBody({ name: "Categoria Atualizada" })
      .expectStatus(200);
  });
});
