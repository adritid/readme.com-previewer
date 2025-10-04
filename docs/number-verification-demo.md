---
title: Sample code for Number Verification
excerpt: The following samples show how to use the Open Gateway Number Verification API, for fraud prevention purposes, in order to check if a given phone number matches the one on the SIM card installed in the end-user's device.
category: 681879c3afc1a0003709c745
---

The following samples show how to use the [Open Gateway Number Verification API](https://opengateway.telefonica.com/en/apis/number-verification), for fraud prevention purposes, in order to check if a given phone number matches the one on the SIM card installed in the end-user's device.

Although the API consumption flow for this API must be always triggered from such end-user's device - therefore from the application's frontend - according to its intrinsic feature, the flow will always complete on the backend. The following code shows, for didactic purposes, a hypothetical or sample SDK used on the backend, in several programming languages, from a generic Open Gateway's channel partner, also known as aggregator.

The final implementation will depend on the channel partner's development tools offering. Some of them might even provide you with both backend SDKs and frontend SDKs, the latter handling details such as network interface switching for proper mobile line identification. Apart from this extra frontend features (available upon channel partner discretion), note that channel partners' Open Gateway SDKs are just code modules wrapping authentication and API calls providing an interface in your app's programming for convenience.

Sample code on how to consume the API without an SDK, directly with HTTP requests, is also provided, and it is common and valid no matter what your partner is, thanks to the CAMARA standardization. If you do not use an SDK you need to code the HTTP calls and additional stuff like encoding your credentials, calling authorization endpoints, handling tokens, etc. You can check our sample [Postman collection](https://github.com/Telefonica/opengateway-postman) as a reference.

> 📘 Want to give it a try before coding?
> Check the [API interactive reference](https://developers.opengateway.telefonica.com/reference/phonenumberverify)

## Table of contents

- [Frontend](#frontend)
    - [Requesting the authorization code from the frontend](#requesting-the-authorization-code-from-the-frontend)
- [Backend](#backend)
    - [Getting the access token from the callback endpoint at the backend](#getting-the-access-token-from-the-callback-endpoint-at-the-backend)
    - [Using the service API](#using-the-service-api)

## Code samples

> 📘 Note
> These are code samples and not finalized ready-to-run code:
> - Remember to replace 'my-app-id' and 'my-app-secret' with the credentials of your app.
> If you registered your test app on our Sandbox, you can retrieve its credentials [here](https://sandbox.opengateway.telefonica.com/my-apps). 
> - Remember also to replace "aggregator/opengateway-sdk" with the SDK from your aggregator.
> If you are using our sandbox SDK, check info and installation of de Sandbox SDK [here](/docs/sdkreference)

### Frontend

This API consumption flow must always start on the end-user's device, since its feature is precisely verifying that a given phone number is the one effectively used in such device, which can be verified by the operator by receiving the online request from it:

* Application's frontend performs an HTTP request to get a `code`, and provides a `redirect_uri` it wants such `code` to be redirected to.
* Application's frontend will receive an HTTP redirect (status 302) and needs to be able to handle it. If it is a web application running on a web browser, the browser will natively follow the redirection. If it is not, in depends on the coding language and/or HTTP module or library used, or on its settings, how the flow will follow all the way to your application's backend through the mobile network operator authentication server.
* Application's backend receives the `code` from this HTTP redirection, by publishing an endpoint in the given `redirect_uri`, and then exchanges it for an access token. The latter is achieved as shown in the [Backend](#backend) flow.

The authentication protocol used in Open Gateway for frontend flows is the OIDC standard Authorization Code Flow. You can check the CAMARA documentation on this flow [here](https://github.com/camaraproject/IdentityAndConsentManagement/blob/release-0.1.0/documentation/CAMARA-API-access-and-user-consent.md#authorization-code-flow-frontend-flow).

#### Requesting the authorization code from the frontend

The following samples show how your application can trigger the authentication flow from the frontend either from code or by submitting a simple HTML form. The same can be achieved from code in any other programming language with the ability to perform HTTP requests:

```javascript HTTP using JavaScript (ES6)
let userPhoneNumber = "+34555555555";

let clientId = "{{apiKey}}";
let clientSecret = "my-app-secret";
let apiScope = "dpv:FraudPreventionAndDetection#number-verification-verify-read";
let myCallbackEndpoint = "{{baseUrl}}/numberverification-callback";

const params = {
  client_id: clientId,
  response_type: "code",
  scope: apiScope,
  redirect_uri: myCallbackEndpoint,
  state: userPhoneNumber // Using state as the parameter that is always forwarded to the redirect_uri
};

// Create the query string
const queryString = new URLSearchParams(params).toString();

// URL with query string
const url = `https://opengateway.aggregator.com/authorize?${queryString}`;

const requestOptions = {
  method: "GET",
  redirect: "follow"
};

fetch(url, requestOptions);
```

```html HTML form
<!--
    In this example you need your callback URL to continue the flow calling the service API
    and providing an HTML response to be shown in the web browser displaying the result.
    The following form is published from the same web server hosting the callback URL.
-->
<form action="https://opengateway.aggregator.com/authorize" method="GET">
  <input type="hidden" name="client_id" value="{{apiKey}}">
  <input type="hidden" name="response_type" value="code">
  <input type="hidden" name="scope" value="dpv:FraudPreventionAndDetection#number-verification-verify-read">
  <input type="hidden" name="redirect_uri" value="{{baseUrl}}/numberverification-callback">
  <input type="text" name="state" placeholder="Enter phone number" value="+34555555555">
  <input type="submit" value="Verify Number">
</form>
```

### Backend

#### Getting the access token from the callback endpoint at the backend

Samples represent how to publish the callback URL in Python or Node.js, so the code from the Auth Code Flow can be received. The same can be achieved in any other language with capabilities to run an HTTP server and listen for the redirect from the authentication flow:

```python Sandbox SDK for Python
from flask import Flask, request
from opengateway_sandbox_sdk import ClientCredentials, NumberVerification

credentials = ClientCredentials(
    clientid='{{apiKey}}',
    clientsecret='my-app-secret'
)

app = Flask(__name__)

@app.route('/numberverification-callback', methods=['GET'])
def callback():
    code = request.args.get('code', '')
    phone_number = request.args.get('state', '')
    api_client = NumberVerification(credentials, code)

if __name__ == '__main__':
    app.run()
```

```javascript Sandbox SDK for Node.js
import sandboxSdk from '@telefonica/opengateway-sandbox-sdk'
const { NumberVerification } = sandboxSdk
import express from "express"

const credentials = ClientCredentials({
    clientId: '{{apiKey}}',
    clientSecret: 'my-app-secret'
})

const app = express()
const port = 3000

app.get('/numberverification-callback', (req, res) => {
    const code = req.query.code
    const phoneNumber = req.query.state
    const apiClient = new NumberVerification(credentials, code)
})

app.listen(port, () => {
    console.log(`Number verification callback URL is running`)
})
```

```python Sample SDK for Python
from flask import Flask, request
from aggregator_opengateway_sdk import ClientCredentials, NumberVerification

credentials = ClientCredentials(
    clientid='{{apiKey}}',
    clientsecret='my-app-secret'
)

app = Flask(__name__)

@app.route('/numberverification-callback', methods=['GET'])
def callback():
    code = request.args.get('code', '')
    phone_number = request.args.get('state', '')
    api_client = NumberVerification(credentials, code)

if __name__ == '__main__':
    app.run()
```

```javascript Sample SDK for Node.js
import { ClientCredentials, NumberVerification } from "aggregator/opengateway-sdk"
import express from "express"

const credentials = ClientCredentials({
    clientId: '{{apiKey}}',
    clientSecret: 'my-app-secret'
})

const app = express()
const port = 3000

app.get('/numberverification-callback', (req, res) => {
    const code = req.query.code
    const phoneNumber = req.query.state
    const apiClient = new NumberVerification(credentials, code)
})

app.listen(port, () => {
    console.log(`Number verification callback URL is running`)
})
```

```python Sample HTTP using Python
import base64
import requests
from flask import Flask, request

client_id = "{{apiKey}}"
client_secret = "my-app-secret"
app_credentials = f"{client_id}:{client_secret}"
credentials = base64.b64encode(app_credentials.encode('utf-8')).decode('utf-8')
api_purpose = "dpv:FraudPreventionAndDetection#number-verification-verify-read"

app = Flask(__name__)

@app.route('/numberverification-callback', methods=['GET'])
def callback():
    code = request.args.get('code', '')
    phone_number = request.args.get('state', '')
    headers = {
        "Content-Type": "application/x-www-form-urlencoded",
        "Authorization": f"Basic {credentials}"
    }
    data = {
        "grant_type": "authorization_code",
        "code": code
    }
    response = requests.post(
        "{{baseUrl}}/token",
        headers=headers,
        data=data
    )
    access_token = response.json().get("access_token")

if __name__ == '__main__':
    app.run()
```

```javascript HTTP using Node.js
import express from "express"

let clientId = "{{apiKey}}"
let clientSecret = "my-app-secret"
let appCredentials = btoa(`${clientId}:${clientSecret}`)
let apiScope = "dpv:FraudPreventionAndDetection#number-verification-verify-read"

const app = express()
const port = 3000

app.get('/numberverification-callback', (req, res) => {
    const code = req.query.code
    const phoneNumber = req.query.state

    let accessToken

    const myHeaders = new Headers()
    myHeaders.append("Content-Type", "application/x-www-form-urlencoded")
    myHeaders.append("Authorization", `Basic ${appCredentials}`)
    const requestBody = JSON.stringify({
        "grant_type": "authorization_code",
        "code": code
    })
    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: requestBody
    }
    fetch("{{baseUrl}}/token", requestOptions)
        .then(response => response.json())
        .then(result => {
            accessToken = result.access_token
        })
})

app.listen(port, () => {
    console.log(`Number verification callback URL is running`)
})
```

#### Using the service API

```javascript
async function verifyNumber(accessToken, phoneNumber) {
    try {
        const response = await axios.post('{{baseUrl}}/number-verification/v0/verify', {
            phoneNumber: phoneNumber
        }, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });
        
        return {
            devicePhoneNumberVerified: response.data.devicePhoneNumberVerified,
            message: response.data.devicePhoneNumberVerified ? 
                'Phone number verified successfully' : 
                'Phone number verification failed'
        };
    } catch (error) {
        throw new Error('Number verification API call failed');
    }
}
```

> ⚠️ Important Security Note
> Never expose your client secret in frontend code. Always handle token exchange on your secure backend server.

> ✅ Best Practices
> - Always validate the phone number format before making API calls
> - Implement proper error handling for network timeouts
> - Cache access tokens appropriately to avoid unnecessary token requests
> - Use HTTPS for all API communications

## Testing with cURL

You can also test the API directly using cURL commands:

```bash
# Step 1: Get authorization code (this should be done from the user's device)
curl -X GET "https://opengateway.telefonica.com/opengateway/number-verification/oauth2/authorize?client_id={{apiKey}}&response_type=code&scope=dpv:FraudPreventionAndDetection%23number-verification-verify-read&redirect_uri={{baseUrl}}/callback&login_hint=tel:+34555555555"

# Step 2: Exchange code for token
curl -X POST "https://opengateway.telefonica.com/opengateway/number-verification/oauth2/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=authorization_code&code=YOUR_AUTH_CODE&redirect_uri={{baseUrl}}/callback&client_id={{apiKey}}&client_secret=YOUR_CLIENT_SECRET"

# Step 3: Verify the number
curl -X POST "{{baseUrl}}/number-verification/v0/verify" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "+34555555555"}'
```

This example demonstrates the complete flow for implementing Number Verification with **{{projectName}}** {{version}}.

## Error Handling

Common error responses and how to handle them:

| Error Code | Description | Action |
|------------|-------------|--------|
| 400 | Bad Request - Invalid phone number format | Validate phone number format |
| 401 | Unauthorized - Invalid or expired token | Refresh access token |
| 403 | Forbidden - Insufficient permissions | Check API scopes |
| 429 | Rate limit exceeded | Implement exponential backoff |
| 500 | Internal server error | Retry with backoff strategy |

> 💡 Pro Tip
> Use the interactive API reference to test your integration before implementing the code. This helps you understand the expected request/response format and catch potential issues early.