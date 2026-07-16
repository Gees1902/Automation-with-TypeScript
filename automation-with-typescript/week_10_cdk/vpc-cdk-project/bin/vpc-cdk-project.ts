#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { VpcCdkProjectStack } from '../lib/vpc-cdk-project-stack';
import { EC2Stack } from '../lib/ec2-stack';
import { RDSStack } from '../lib/rds-stack';

const app = new cdk.App();

const env = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEFAULT_REGION,
};

const vpcStack = new VpcCdkProjectStack(app, 'VpcCdkProjectStack', {
  env,
});

new EC2Stack(app, 'MyEC2Stack', {
  env,
  vpc: vpcStack.vpc,
});

// Create the RDS stack
const rdsStack = new RDSStack(
  app,
  'RDSStack',
  {
    vpc: vpcStack.vpc,
  }
);

// Explicit dependencies
ec2Stack.addDependency(vpcStack);
rdsStack.addDependency(vpcStack);


app.synth();

  /* Uncomment the next line to specialize this stack for the AWS Account
   * and Region that are implied by the current CLI configuration. */
  // env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },

  /* Uncomment the next line if you know exactly what Account and Region you
   * want to deploy the stack to. */
  // env: { account: '123456789012', region: 'us-east-1' },

  /* For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html */

