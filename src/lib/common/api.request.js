import { API_URL } from 'src/lib/common/config'

const CONTENT_TYPES = Object.freeze({
  JSON: 'application/json',
  MULTIPART: 'multipart/form-data',
  BLOB: 'blob',
})

const HTTP_METHODS = Object.freeze({
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
  PATCH: 'PATCH',
})

async function apiRequest(
  url,
  method,
  resource,
  data = { params: {} },
  contentType = 'JSON'
) {
  validateInputs(method, resource, contentType)

  try {
    const response = await connect(
      url,
      method,
      resource,
      data.params,
      contentType
    )
    return response
  } catch (error) {
    handleApiError(error)
  }
}

const connect = async (baseUrl, method, resource, params, contentType) => {
  const httpMethod = HTTP_METHODS[method]
  let url = `${baseUrl || API_URL}${resource}`
  const headers = {}
  let body = null

  if (httpMethod === 'GET') {
    const queryString = new URLSearchParams(params).toString()
    url = queryString ? `${url}?${queryString}` : url
  } else if (contentType === 'MULTIPART') {
    const formData = new FormData()
    Object.keys(params).forEach(key => {
      formData.append(key, params[key])
    })
    body = formData
  } else if (contentType === 'JSON') {
    headers['Content-Type'] = CONTENT_TYPES.JSON
    body = JSON.stringify(params)
  } else {
    body = params
  }

  const response = await fetch(url, {
    method: httpMethod,
    headers,
    body,
  })

  return await parseResponse(response, contentType)
}

const parseResponse = async (response, contentType) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw {
      response: {
        status: response.status,
        data: errorData,
      },
    }
  }

  if (contentType === 'BLOB') {
    return await response.blob()
  }

  return await response.json()
}

const validateInputs = (method, resource, contentType) => {
  if (!method || !resource) {
    throw new Error('Type and resource are required')
  }

  if (!HTTP_METHODS[method]) {
    throw new Error(`Invalid HTTP method: ${method}`)
  }

  if (!CONTENT_TYPES[contentType]) {
    throw new Error(`지원하지 않는 Content-Type입니다. : ${contentType}`)
  }
}

const handleApiError = error => {
  if (error.response) {
    switch (error.response.status) {
      case 401:
      case 403:
        if (window.location.pathname !== '/auth') {
          window.location.href = '/auth'
        }
        break
    }
    throw {
      status: error.response?.status,
      message: error.response?.data?.message || '다시 시도해주세요.',
      data: error.response?.data,
    }
  }
  throw {
    status: 500,
    message: '네트워크 에러가 발생했습니다.',
    error,
  }
}

export default apiRequest
