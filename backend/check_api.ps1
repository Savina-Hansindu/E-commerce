try {
    $categories = Invoke-RestMethod -Uri "http://localhost:8080/api/categories"
    $products = Invoke-RestMethod -Uri "http://localhost:8080/api/products"
    Write-Host "Categories Count: $($categories.Count)"
    Write-Host "Products Count: $($products.Count)"
    $categories | ForEach-Object {
        $catId = $_.id
        $catName = $_.name
        $catProducts = $products | Where-Object { $_.category.id -eq $catId }
        Write-Host "Category: $catName (ID: $catId) - Products: $($catProducts.Count)"
    }
} catch {
    Write-Error $_.Exception.Message
}
