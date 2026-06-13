import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSecurityIotsecuritysolutionanalytics implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Security Iotsecuritysolutionanalytics',
                name: 'N8nDevAzureSecurityIotsecuritysolutionanalytics',
                icon: { light: 'file:./azure-security-iotsecuritysolutionanalytics.png', dark: 'file:./azure-security-iotsecuritysolutionanalytics.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Security Center API specification for Microsoft.Security resource provider.',
                defaults: { name: 'Azure Security Iotsecuritysolutionanalytics' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSecurityIotsecuritysolutionanalyticsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
