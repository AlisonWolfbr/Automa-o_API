const pactum = require('pactum');
const { categorySchema } = require('../../contract/categoryContract');

describe('ADD CATEGORY', () => {
  it('should add a new category', async () => {
    await pactum.spec()
      .post('/category/addCategory')
      .withBody({ name: "Nova Categoria" })
      .expectStatus(201)
      .expectJsonMatch(categorySchema);
  });
});
