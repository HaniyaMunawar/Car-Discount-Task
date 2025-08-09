function carsDiscount(price, percent) {
            var discountAmount = price * (percent / 100);
            var finalPrice = price - discountAmount;
            alert("The discount was: " + percent + "%\nThe final deal after discount: $" + finalPrice);
        }