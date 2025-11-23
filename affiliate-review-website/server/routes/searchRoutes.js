const express = require('express');
const {
    searchProducts,
    getSearchFacets,
    autocomplete,
    advancedSearch
} = require('../controllers/searchController');

const router = express.Router();

router.get('/', searchProducts);
router.get('/facets', getSearchFacets);
router.get('/autocomplete', autocomplete);
router.post('/advanced', advancedSearch);

module.exports = router;
