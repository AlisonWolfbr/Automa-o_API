const pactum = require('pactum');

describe('DELETE CATEGORY', () => {
  it('should delete a category', async () => {
    await pactum.spec()
      .delete('/category/deleteCategory/1')
      .expectStatus(200);
  });
});
