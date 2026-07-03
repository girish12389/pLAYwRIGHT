
import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker'

const BASE_URL = 'https://conduit-api.bondaracademy.com'

const ENDPOINTS = {
    TAGS: '/api/tags',
    ARTICLES: '/api/articles',
    USERS: {
        BASE: '/api/users',
        LOGIN: '/api/users/login'
    }
}

//request fixture is needed to automate APIs. 
test.skip('get Tags API', async ({ request }) => {

    //Asynchronous operation. 
    //Await means pause here until the API responds.
    //By default, Playwright will wait up to 30 seconds for the API response. 
    //If the server doesn't reply in 30 seconds, Playwright throws a timeout error.

    const response = await request.get('https://conduit-api.bondaracademy.com/api/tags')
    const body = await response.json()
    console.log(body)

    //1. Did the API return 200 OK?
    expect(response.status()).toBe(200)

    //Verify that the response body has a tags key. 
    expect(body).toHaveProperty('tags')

    //Check that the tags array is not empty. 
    expect(body.tags.length).toBeGreaterThan(0)
    expect(body.tags.length).toBeLessThanOrEqual(10)

    //Check that a specific tag exists, for example GitHub. 
    expect(body.tags).toContain('GitHub')

    //Check that the very first element of the tags array is equal to test. 
    expect(body.tags[0]).toBe('Test')
})

test('get Tags API - optimized', async ({ request }) => {
    // const response = await request.get('https://conduit-api.bondaracademy.com/api/tags')
    const response = await request.get(BASE_URL + ENDPOINTS.TAGS)

    //1. Did the API return 200 OK? Status Validation 
    expect(response.status()).toBe(200)

    const body = await response.json()

    //Verify that the response body has a tags key. 
    //2. Structure Validation 
    expect(body).toHaveProperty('tags')

    //3. Data Validation: Is the data in the correct format and range?
    //It checks the rules of the data. 
    const { tags } = body

    //Check that the tags array is not empty. 
    expect(Array.isArray(tags)).toBe(true)
    expect(tags).toBeInstanceOf(Array)      //Above is more explicit and easier to understand. 
    expect(tags).not.toHaveLength(0)
    expect(tags.length).toBeLessThanOrEqual(10)

    //4. Content Validation: Does the data contain the exact expected values? 
    expect(tags).toContain('GitHub')
    expect(tags[0]).toBe('Test')
})

//By default, Playwright will consider only those files as test cases which have
//.spec.ts or.test.ts. 
//This is the Playwright setting we can use to change this setting -> testMatch

test('get all Articles API', async ({ request }) => {
    const response = await request.get(BASE_URL + ENDPOINTS.ARTICLES, {
        params: {
            limit: 10,
            offset: 0
        }
    })

    //1. Status Validation
    expect(response.status()).toBe(200)

    const body = await response.json()
    const { articles, articlesCount } = body     //Destructuring syntax

    //Without the destructuring syntax, this is how we would use. 
    // const articles = body.article
    // const articlesCount = body.articlesCount

    //2. Structure validation 
    expect(Array.isArray(articles)).toBe(true)

    //3. Data Validation 
    expect(articles.length).toBeLessThanOrEqual(10)

    //4. Content Validation
    expect(articlesCount).toBe(10)
})

/*
This is my create article flow:
1. Run the login API.
2. Capture the token from the login response.
3. Use that token while calling the create article API and all the subsequent APIs.
*/

//The type only needs the properties you care about. 
type Article = {
    slug: string,
    title: string
}

test('create article', async ({ request }) => {
    // const response = await request.get('https://conduit-api.bondaracademy.com/api/tags')
    const loginResponse = await request.post(`${BASE_URL}${ENDPOINTS.USERS.LOGIN}`, {
        data: {
            user: {
                email: "piyushtest@test.com",
                password: "123456"
            }
        }
    })

    //Verify login succeeded.
    expect(loginResponse.status()).toBe(200)

    const loginBody = await loginResponse.json()
    // const authToken = loginBody.user.token

    //2. Validate structure
    expect(loginBody).toHaveProperty('user')

    //3. Extract token.
    // const { token: authToken } = loginBody.user
    const { token } = loginBody.user
    console.log(token)

    //4. Optional Validation
    expect(token).toBeTruthy()      //0, false, "", NaN, null, undefined

    const articleData = {
        title: `Test Article ${faker.lorem.words(3)} `,
        description: faker.lorem.sentence(),
        body: faker.lorem.paragraph(),
        tagList: []
    }
    console.log(articleData)

    const createArticleResponse = await request.post(`${BASE_URL}${ENDPOINTS.ARTICLES}`, {
        data: {
            article: articleData
        },
        headers: {
            authorization: `Token ${token}`
        }
    })

    //Naming Convention: ACTION + TYPE
    expect(createArticleResponse.status()).toBe(201)
    const createArticleBody = await createArticleResponse.json()

    expect(createArticleBody).toHaveProperty('article')
    expect(createArticleBody.article).toHaveProperty('title')
    expect(createArticleBody.article.title).toBe(articleData.title)

    //Get Articles API
    const articlesResponse = await request.get(`${BASE_URL}${ENDPOINTS.ARTICLES}`, {
        params: {
            limit: 10,
            offset: 0
        },
        headers: {
            authorization: `Token ${token}`
        }
    })

    //1. Status Validation
    expect(articlesResponse.status()).toBe(200)

    const articlesbody = await articlesResponse.json()
    expect(articlesbody).toHaveProperty('articles')

    const createdSlug = createArticleBody.article.slug

    //forEach(), map()
    // filter() - It gives me an array of all matching elements.
    // find() - It gives me the first match(not an array).
    // It gives undefined if there is no match. 

    //TypeScript does not know what type article is inside your find function. 
    //It is not a runtime problem; it is a compile-time safety warning.
    const createdArticle = articlesbody.articles.find(
        (article: Article) => article.slug === createdSlug
    )

    expect(createdArticle).toBeTruthy()

    //Check that the title of the created article matches the expected title. 
    expect(createdArticle?.title).toBe(articleData.title)

    //??    Nullish coalescing operator
    //?.    Optional chaining operator

    //createdArticle?.title
    //If the createdArticle exists, get the title.
    //If the createdArticle is undefined, return undefined. 
    //Do not crash

    /*
    createdArticle = {
        title: "Test Article2"
    }

    createdArticle?.title   -> "Test Article2"
    ?. means accessing safely
    */

    //Delete Article API
    const deleteArticleResponse = await request.delete(
        `${BASE_URL + ENDPOINTS.ARTICLES}/${createdSlug}`,
        {
            headers: {
                authorization: `Token ${token}`
            }
        })

    //Verify the article. 
    expect(deleteArticleResponse.status()).toBe(204)      

})

/*
- Login
- Create
- Verify Creation
- Delete
- Verify Deletion
*/

/*
Install the Faker library. Run the following command. 
npm install @faker-js/faker

Next step is to import it. 
import { faker } from '@faker-js/faker'
*/