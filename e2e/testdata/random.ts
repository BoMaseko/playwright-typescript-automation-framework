import { faker } from '@faker-js/faker';
import { customerDetails } from './sauceLabsInterfaces';

export function getRandomCustomerDetails(): customerDetails {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode(),
  };
}
