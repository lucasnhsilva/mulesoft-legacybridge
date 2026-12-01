import { Controller, Get, NotFoundException, Param } from '@nestjs/common';

const customers = new Map([
  ['1001', { COD_CLI: '1001', NOM_CLI: 'Mariana Costa' }],
  ['1002', { COD_CLI: '1002', NOM_CLI: 'Rafael Lima' }],
]);

@Controller('legacy/customers')
export class CustomersController {
  @Get(':id')
  findById(@Param('id') id: string) {
    const customer = customers.get(id);

    if (!customer) {
      throw new NotFoundException({
        COD_ERR: 'CLI_NAO_ENCONTRADO',
        MSG_ERR: 'Cliente nao encontrado',
      });
    }

    return customer;
  }
}
