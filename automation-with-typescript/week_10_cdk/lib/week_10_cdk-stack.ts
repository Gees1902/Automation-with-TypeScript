import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-sqs';


interface MyBucketProps {
  bucketName: string;
  versioned: boolean;
  encryption: s3.BucketEncryption;


  export class Week10CdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const myBucketProps: MyBucketProps = {
      bucketName: 'my-s3-GP-CDK-bucket' + this.account,
      versioned: true,
      encryption: s3.BucketEncryption.S3_MANAGED,
    }

    new s3.Bucket(this, 'MyFirstBucket', myBucketProps);
  }
}


    
    

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'Week10CdkQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
  }
}
