export const fetchCountries = async (params = {}) => {
  const data = await jsonApi('/static/address/countries.json')
  const countries = data.map(item => {
    return {
      id: item._id.$oid,
      name: item.name,
      iso: item.iso
    }
  })
  return setData(countries, params)
}
export const fetchProvinces = async (params) => {
  const data = await jsonApi('/static/address/provinces.json')
  const provinces = data.map(item => {
    return {
      id: item._id.$oid,
      name: item.name,
      country: item.country,
      iso: item.country_iso
    }
  })
  return setData(provinces, params)
}

export const fetchCities = async (params) => {
  const data = await jsonApi('/static/address/cities.json')
  const cities = data.map(item => {
    return {
      id: item._id.$oid,
      name: item.name,
      iso: item.district_name
    }
  })
  return setData(cities, params)
}
const jsonApi = async (args) => {
  try {
    const jsonArray = await fetch(args)
    return await jsonArray.json()
  } catch (error) {
    return []
  }
}
const setData = (data, params) => {
  const sortBy = params.sortBy || 'name'
  const iso = params.iso || ''
  if(!params.iso) return data.sort(dynamicSort(sortBy))
  return data.filter(item => item.iso === iso).sort(dynamicSort(sortBy))
}
const dynamicSort = (key = 'name') => {
  var sortOrder = 1;
  if(key[0] === "-") {
    sortOrder = -1;
    key = key.substr(1);
  }
  return function (a,b) {
    /* next line works with strings and numbers, 
    * and you may want to customize it to your needs
    */
    var result = (a[key] < b[key]) ? -1 : (a[key] > b[key]) ? 1 : 0;
    return result * sortOrder;
  }
}