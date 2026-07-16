import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-ec2';

export class VpcCdkProjectStack extends cdk.Stack {
  public readonly vpc: cdk.aws_ec2.Vpc;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);


    this.vpc = new cdk.aws_ec2.Vpc(this, 'MyVpc', {
      maxAzs: 2, // Default is all AZs in the region
      subnetConfiguration: [
        {
          cidrMask: 24,
          name: 'public',
          subnetType: cdk.aws_ec2.SubnetType.PUBLIC,
        },
        {
          cidrMask: 24,
          name: 'private',
          subnetType: cdk.aws_ec2.SubnetType.PRIVATE_ISOLATED,
        },
        {  
          cidrMask: 24,
          name: "database", 
          subnetType: cdk.aws_ec2.SubnetType.PRIVATE_ISOLATED,
        },

      ],  
    })
    
    new cdk.CfnOutput(this, 'VpcId', {
      value: this.vpc.vpcId,
      description: 'VPC ID'
    })
  }
}
  
    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'VpcCdkProjectQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
  

