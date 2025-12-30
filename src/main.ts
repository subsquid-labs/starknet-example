import {run} from '@subsquid/batch-processor'
import {DataSourceBuilder, StarknetRpcClient} from '@subsquid/starknet-stream'
import {TypeormDatabase} from '@subsquid/typeorm-store'
import {Transfer} from './model'

// The leading zero that you might see in the explorer shouldn't be used here
const USDC_ADDRESS = '0x53c91253bc9682c04929ca02ed00b3e423f6710d2ee7e0d5ebb06f3ecf368a8'

const dataSource = new DataSourceBuilder()
  .setGateway('https://v2.archive.subsquid.io/network/starknet-mainnet')
  .setRpc(process.env.STARKNET_NODE == null ? undefined : {
    client: new StarknetRpcClient({
      url: process.env.STARKNET_NODE,
      // rateLimit: 100 // requests per sec
    }),
    strideConcurrency: 10
  })
  .setBlockRange({from: 100000, to: 100000})
  .setFields({
    block: { // block header fields
      timestamp: true
    },
    transaction: { // transaction fields
      transactionHash: true
    },
    event: {
      fromAddress: true,
      data: true,
      keys: true
    }
  })
  .addEvent({
  })
  .build()

const database = new TypeormDatabase()

run(dataSource, database, async ctx => {
  let transfers: Transfer[] = []

  for (let block of ctx.blocks) {
    for (let event of block.events) {
      console.log(event)
    }
  }

  await ctx.store.insert(transfers)
})
