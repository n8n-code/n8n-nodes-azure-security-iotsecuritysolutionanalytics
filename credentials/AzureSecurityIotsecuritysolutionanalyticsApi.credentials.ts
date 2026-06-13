import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSecurityIotsecuritysolutionanalyticsApi implements ICredentialType {
        name = 'N8nDevAzureSecurityIotsecuritysolutionanalyticsApi';

        displayName = 'Azure Security Iotsecuritysolutionanalytics API';

        icon: Icon = { light: 'file:../nodes/AzureSecurityIotsecuritysolutionanalytics/azure-security-iotsecuritysolutionanalytics.png', dark: 'file:../nodes/AzureSecurityIotsecuritysolutionanalytics/azure-security-iotsecuritysolutionanalytics.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Security Iotsecuritysolutionanalytics API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
