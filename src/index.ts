#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import * as StellarSdk from '@stellar/stellar-sdk';
import { calculateFromAccountResponse } from './stellarBalance';

const program = new Command();

program
  .name('stellar-balance-checker')
  .description('Check usable balance of a Stellar account')
  .version('1.0.0')
  .argument('[address]', 'Stellar public address')
  .option('-h, --horizon <url>', 'Horizon server URL', 'https://horizon.stellar.org')
  .action(async (address, options) => {
    try {
      let stellarAddress = address;

      if (!stellarAddress) {
        const answers = await inquirer.prompt([
          {
            type: 'input',
            name: 'address',
            message: 'Enter Stellar public address:',
            validate: (input: string) => {
              try {
                StellarSdk.StrKey.decodeEd25519PublicKey(input);
                return true;
              } catch (error) {
                return 'Invalid Stellar address. Please enter a valid public key (starts with G).';
              }
            },
          },
        ]);
        stellarAddress = answers.address;
      }

      const server = new StellarSdk.Horizon.Server(options.horizon);
      const account = await server.loadAccount(stellarAddress);
      const breakdown = calculateFromAccountResponse(account);

      console.log('\n' + '='.repeat(60));
      console.log(`Stellar Address: ${stellarAddress}`);
      console.log('='.repeat(60));
      console.log('\nBALANCE SUMMARY');
      console.log('-'.repeat(60));
      console.log(`Available Balance:   ${breakdown.availableBalance.toFixed(7)} XLM`);
      console.log(`Native Balance:      ${getNativeBalance(account).toFixed(7)} XLM`);
      console.log(`Minimum Balance:     ${breakdown.minimumBalanceXLM.toFixed(7)} XLM\n`);

      console.log('RESERVE BREAKDOWN');
      console.log('-'.repeat(60));
      console.log(`Base Account:        ${breakdown.breakdown.baseAccountCost.toFixed(7)} XLM (${BASE_ACCOUNT_RESERVES} entries)`);
      console.log(`Trustlines:          ${breakdown.breakdown.trustlinesCost.toFixed(7)} XLM (${breakdown.trustlines} trustline${breakdown.trustlines !== 1 ? 's' : ''})`);
      console.log(`Offers:              ${breakdown.breakdown.offersCost.toFixed(7)} XLM (${breakdown.offers} offer${breakdown.offers !== 1 ? 's' : ''})`);
      console.log(`Signers:             ${breakdown.breakdown.signersCost.toFixed(7)} XLM (${breakdown.signers} signer${breakdown.signers !== 1 ? 's' : ''})`);
      console.log(`Data Entries:        ${breakdown.breakdown.dataEntriesCost.toFixed(7)} XLM (${breakdown.dataEntries} entr${breakdown.dataEntries !== 1 ? 'ies' : 'y'})`);
      console.log(`Sponsorship:         ${(breakdown.breakdown.sponsoringCost - breakdown.breakdown.sponsoredSavings).toFixed(7)} XLM`);
      console.log(`  - Sponsoring:       ${breakdown.breakdown.sponsoringCost.toFixed(7)} XLM (${breakdown.sponsoringCount} item${breakdown.sponsoringCount !== 1 ? 's' : ''})`);
      console.log(`  - Sponsored:        -${breakdown.breakdown.sponsoredSavings.toFixed(7)} XLM (${breakdown.sponsoredCount} item${breakdown.sponsoredCount !== 1 ? 's' : ''})`);
      console.log(`Selling Liabilities: ${breakdown.breakdown.totalSellingLiabilities.toFixed(7)} XLM\n`);
      console.log('='.repeat(60) + '\n');
    } catch (error: any) {
      if (error.response && error.response.status === 404) {
        console.error('\nError: Account not found. Please check the address and try again.\n');
        process.exit(1);
      } else if (error.message.includes('Invalid address')) {
        console.error('\nError: Invalid Stellar address. Please enter a valid public key.\n');
        process.exit(1);
      } else {
        console.error('\nError:', error.message || 'An unexpected error occurred');
        console.error('Make sure the address is valid and you have an internet connection.\n');
        process.exit(1);
      }
    }
  });

program.parse();

import { getNativeBalance } from './stellarBalance';
import { BASE_ACCOUNT_RESERVES } from './stellarBalance';
