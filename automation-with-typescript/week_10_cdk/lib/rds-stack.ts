import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as rds from 'aws-cdk-lib/aws-rds';
import { RDSStack } from '../lib/rds-stack';

interface RDSStackProps extends cdk.StackProps {
  vpc: ec2.Vpc;
}

export class RDSStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: RDSStackProps) {
    super(scope, id, props);

    // Create the RDS MySQL database instance
    const database = new rds.DatabaseInstance(this, 'MyRDSInstance', {
      vpc: props.vpc,

      // Place RDS in the isolated database subnets
      vpcSubnets: {
        subnetType: ec2.SubnetType.PRIVATE_ISOLATED,
        subnetGroupName: 'database',
        onePerAz: true,
      },

      // MySQL 8.0 database engine
      engine: rds.DatabaseInstanceEngine.mysql({
        version: rds.MysqlEngineVersion.VER_8_0,
      }),

      // db.t3.micro
      instanceType: ec2.InstanceType.of(
        ec2.InstanceClass.BURSTABLE3,
        ec2.InstanceSize.MICRO
      ),

      // Storage configuration
      allocatedStorage: 20,
      maxAllocatedStorage: 30,
      storageType: rds.StorageType.GP3,
      storageEncrypted: true,

      // Database configuration
      databaseName: 'appdatabase',
      credentials: rds.Credentials.fromGeneratedSecret('admin'),

      // Keep the database private
      publiclyAccessible: false,
      multiAz: false,

      // Exercise cleanup settings
      deletionProtection: false,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      deleteAutomatedBackups: true,

      // Basic backup setting
      backupRetention: cdk.Duration.days(1),
    });

    // Add tags
    cdk.Tags.of(database).add('Name', 'MyPrivateRDS');
    cdk.Tags.of(database).add('Environment', 'Development');
    cdk.Tags.of(database).add('Project', 'Week10CDK');

    // Output the RDS endpoint
    new cdk.CfnOutput(this, 'RDSEndpoint', {
      value: database.dbInstanceEndpointAddress,
      description: 'The endpoint address of the RDS database',
    });

    // Output the database port
    new cdk.CfnOutput(this, 'RDSPort', {
      value: database.dbInstanceEndpointPort,
      description: 'The port used by the RDS database',
    });

    // Output the secret name
   if (database.secret) {
  new cdk.CfnOutput(this, 'RDSSecretName', {
    value: database.secret.secretName,
    description: 'Secrets Manager secret containing the RDS credentials',
  });
   }
  }
}

     