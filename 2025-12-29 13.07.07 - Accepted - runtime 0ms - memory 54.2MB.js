var numberOfPairs = function(nums) {
        const count = new Map();
            for (const num of nums) {
                    count.set(num, (count.get(num) || 0) + 1);
                        }
                            let pairs = 0, leftover = 0;
                                for (const c of count.values()) {
                                        pairs += Math.floor(c / 2);
                                                leftover += c % 2;
                                                    }
                                                        return [pairs, leftover];
                                                        };