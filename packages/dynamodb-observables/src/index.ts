import { DynamoDB, type ScanInput } from '@aws-sdk/client-dynamodb';
import { unmarshall } from '@aws-sdk/util-dynamodb';
import { defer, map, type Observable } from 'rxjs';

const dynamodb = new DynamoDB({ apiVersion: '2012-08-10' });

const getDynamoScan$ = (
  params: ScanInput
): Observable<Record<string, unknown>[]> =>
  defer(() => dynamodb.scan(params)).pipe(
    map(({ Items = [] }) => Items.map((item) => unmarshall(item)))
  );

export const getCategory$ = () =>
  getDynamoScan$({
    TableName: 'jsfun_category',
  });

export const getSite$ = () => getDynamoScan$({ TableName: 'jsfun_site' });

export const getGithub$ = () =>
  getDynamoScan$({
    TableName: 'jsfun_git',
    // ScanFilter: {
    //   category: {
    //     ComparisonOperator: 'EQ',
    //     AttributeValueList: [
    //       {
    //         N: '1',
    //       },
    //     ],
    //   },
    // },
  });
