import { LOGGING_URL } from 'src/lib/common/config'
import apiRequest from 'src/lib/common/api.request'

export default async params => {
  const response = await apiRequest(LOGGING_URL, 'POST', '/log', { params })
  return response.data
}
