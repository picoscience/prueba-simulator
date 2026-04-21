import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  findAll() {
    return [
      {
        id: '1',
        name: 'Cuenta Ahorro Flexible',
        type: 'ahorros',
        interestRate: 0.015,
        currency: 'COP',
        minBalance: 0,
        description: 'Cuenta sin cuota de manejo con disponibilidad inmediata.',
      },
      {
        id: '2',
        name: 'Cuenta Ahorro Premium',
        type: 'ahorros',
        interestRate: 0.025,
        currency: 'COP',
        minBalance: 5000000,
        description: 'Mayor rentabilidad para clientes con saldo alto.',
      },
      {
        id: '3',
        name: 'Cuenta Digital Jóvenes',
        type: 'ahorros',
        interestRate: 0.02,
        currency: 'COP',
        minBalance: 0,
        description: 'Cuenta enfocada en jóvenes con beneficios digitales.',
      },
      {
        id: '4',
        name: 'Cuenta Empresarial Básica',
        type: 'empresarial',
        interestRate: 0.01,
        currency: 'COP',
        minBalance: 1000000,
        description: 'Cuenta para pequeñas empresas con servicios básicos.',
      },
      {
        id: '5',
        name: 'Cuenta Empresarial Plus',
        type: 'empresarial',
        interestRate: 0.018,
        currency: 'COP',
        minBalance: 10000000,
        description: 'Servicios avanzados para empresas en crecimiento.',
      },
      {
        id: '6',
        name: 'Cuenta Ahorro Programado',
        type: 'ahorros',
        interestRate: 0.03,
        currency: 'COP',
        minBalance: 200000,
        description: 'Ideal para metas de ahorro a mediano plazo.',
      },
      {
        id: '7',
        name: 'Cuenta Nómina',
        type: 'nomina',
        interestRate: 0.012,
        currency: 'COP',
        minBalance: 0,
        description:
          'Para recibir pagos de salario con beneficios adicionales.',
      },
      {
        id: '8',
        name: 'Cuenta Ahorro Infantil',
        type: 'ahorros',
        interestRate: 0.02,
        currency: 'COP',
        minBalance: 0,
        description: 'Fomenta el ahorro desde temprana edad.',
      },
    ];
  }
}
