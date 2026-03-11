package com.sports.ecommerce.config;

import com.sports.ecommerce.model.Category;
import com.sports.ecommerce.model.Product;
import com.sports.ecommerce.repository.CategoryRepository;
import com.sports.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.util.Optional;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @Override
    public void run(String... args) throws Exception {
        System.out.println("=======================================================");
        System.out.println("   DATA INITIALIZATION CHECK STARTED");
        System.out.println("=======================================================");

        // Seed Categories and Products
        seedCategoryAndProducts(categoryRepository, productRepository, "Football", new String[][] {
            {"Phantom Elite FG", "249.99", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600", "Precision-engineered cleats for ultimate ball control and speed on firm ground."},
            {"Vapor Grip3 Gloves", "120.00", "https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=600", "Elite goal-keeping gloves with ACC technology for all-weather grip."},
            {"Strike Pro Football", "35.00", "https://images.unsplash.com/photo-1614632537190-23e4146777db?q=80&w=600", "Durable, textured casing for consistent touch and accurate flight."},
            {"Mercurial Lite Shin Guards", "25.00", "https://images.unsplash.com/photo-1526232761682-d26e03e3ce8b?q=80&w=600", "Low-profile shell protection with a secure, comfortable fit."},
            {"Academy Team Backpack", "55.00", "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600", "Spacious storage with specialized compartments for all your gear."}
        });

        seedCategoryAndProducts(categoryRepository, productRepository, "Running", new String[][] {
            {"AlphaFly Next% 2", "285.00", "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600", "The ultimate marathon shoe, engineered for maximum energy return and speed."},
            {"Pegasus Turbo Next Nature", "150.00", "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600", "Responsive training shoe with recycled ZoomX foam for everyday speed."},
            {"Dri-FIT Miler Running Top", "40.00", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600", "Lightweight and breathable running shirt for high-mileage comfort."},
            {"AeroSwift Running Shorts", "65.00", "https://images.unsplash.com/photo-1563122870-6b0b48a0af09?q=80&w=600", "Ultra-lightweight and breathable shorts designed for race day performance."},
            {"Elite Lightweight Running Socks", "18.00", "https://images.unsplash.com/photo-1588622144889-aa8e9a28db94?q=80&w=600", "Snug, breathable socks with arch support to keep you comfortable for miles."}
        });

        seedCategoryAndProducts(categoryRepository, productRepository, "Training", new String[][] {
            {"Metcon 8 Tactical", "130.00", "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600", "Ultimate stability and durability for high-intensity functional training."},
            {"Pro Recovery Foam Roller", "45.00", "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=600", "High-density foam roller for deep tissue massage and elite recovery."},
            {"Cast Iron Kettlebell 16kg", "60.00", "https://images.unsplash.com/photo-1603233720068-0720b080c98f?q=80&w=600", "Premium cast iron kettlebell for versatile full-body workouts."},
            {"Adjustable Dumbbell Set", "300.00", "https://images.unsplash.com/photo-1586401700818-10025fa89627?q=80&w=600", "Space-saving adjustable dumbbell set perfect for home gyms."},
            {"Resistance Bands Set", "35.00", "https://images.unsplash.com/photo-1598289431512-b97b0a3f914b?q=80&w=600", "Durable latex resistance bands for strength training and physical therapy."}
        });

        seedCategoryAndProducts(categoryRepository, productRepository, "Basketball", new String[][] {
            {"Precision 6 Pro", "160.00", "https://images.unsplash.com/photo-1546503393-46577c59af73?q=80&w=600", "Agile and responsive basketball shoes for quick cuts and explosive jumps."},
            {"Elite Series Basketball", "85.00", "https://images.unsplash.com/photo-1544919982-b61976f0ba43?q=80&w=600", "Official size and weight ball with moisture-wicking composite leather."},
            {"DNA Basketball Shorts", "45.00", "https://images.unsplash.com/photo-1515243061678-14fc18b1464c?q=80&w=600", "Lightweight, breathable shorts designed for superior on-court comfort."},
            {"Elite Crew Basketball Socks", "16.00", "https://images.unsplash.com/photo-1582266255765-fa5cf1a1d501?q=80&w=600", "Targeted cushioning for impact absorption on the hardwood court."},
            {"Hoops Elite Backpack", "75.00", "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600", "Durable backpack with ventilated shoe compartment and padded laptop sleeve."}
        });

        seedCategoryAndProducts(categoryRepository, productRepository, "Tennis", new String[][] {
            {"Court Air Zoom NXT", "140.00", "https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?q=80&w=600", "Lightning-fast tennis shoes with forefoot Zoom Air for elite court coverage."},
            {"Carbon Pro Racket", "220.00", "https://images.unsplash.com/photo-1617083281297-af33e69ad093?q=80&w=600", "Ultra-lightweight carbon fiber racket for maximum power and spin control."},
            {"Championship Tennis Balls (3-Pack)", "15.00", "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=600", "Extra-duty felt balls for exceptional durability and consistent bounce."},
            {"Pro Tacky Overgrip", "8.00", "https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?q=80&w=600", "High-tack, moisture-absorbent overgrip for a secure hold on your racket."},
            {"Advantage Tennis Bag", "110.00", "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=600", "Holds up to 6 rackets with thermal-lined and accessory compartments."}
        });

        seedCategoryAndProducts(categoryRepository, productRepository, "Cricket", new String[][] {
            {"Elite Willow 1.0 Bat", "450.00", "https://images.unsplash.com/photo-1593341604935-03b496a099d4?q=80&w=600", "Grade 1 English Willow bat for professional-level power hitting."},
            {"Pro Guard Helmet", "180.00", "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?q=80&w=600", "Advanced shell protection with titanium grille for maximum safety."},
            {"Test Match Cricket Ball", "35.00", "https://images.unsplash.com/photo-1531415074941-6ef2136d5306?q=80&w=600", "Premium hand-stitched leather cricket ball for professional match play."},
            {"Pro Batting Pads", "120.00", "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?q=80&w=600", "Ultra-lightweight leg guards offering maximum protection and mobility."},
            {"Premium Batting Gloves", "75.00", "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=600", "Sheep leather palm batting gloves with exceptional grip and comfort."}
        });

        System.out.println("=======================================================");
        System.out.println("   DATA INITIALIZATION COMPLETED");
        System.out.println("=======================================================");
    }

    private void seedCategoryAndProducts(CategoryRepository categoryRepo, ProductRepository productRepo, String categoryName, String[][] products) {
        Optional<Category> existingCat = categoryRepo.findByNameIgnoreCase(categoryName);
        Category category;
        if (existingCat.isPresent()) {
            category = existingCat.get();
        } else {
            category = new Category();
            category.setName(categoryName);
            category = categoryRepo.save(category);
            System.out.println("Created Category: " + categoryName);
        }

        // Check if products exist for this category
        boolean productsExist = !productRepo.findByCategoryId(category.getId()).isEmpty();
        if (!productsExist) {
            System.out.println("Seeding products for Category: " + categoryName);
            for (String[] pData : products) {
                Product product = new Product();
                product.setName(pData[0]);
                product.setPrice(new BigDecimal(pData[1]));
                product.setImageUrl(pData[2]);
                product.setDescription(pData[3]);
                product.setStockQuantity(50);
                product.setAverageRating(4.5 + Math.random() * 0.5);
                product.setCategory(category);
                productRepo.save(product);
            }
        } else {
            System.out.println("Products already exist for Category: " + categoryName + " (Count: " + productRepo.findByCategoryId(category.getId()).size() + ")");
        }
    }
}
