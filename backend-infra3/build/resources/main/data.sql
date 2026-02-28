INSERT INTO boxer (name, wins, losses, power, speed) VALUES
                                                         ('Muhammad Ali', 56, 5, 90, 95),
                                                         ('Mike Tyson', 50, 6, 98, 88),
                                                         ('Floyd Mayweather', 50, 0, 85, 92),
                                                         ('Manny Pacquiao', 62, 7, 88, 90)
    ON CONFLICT DO NOTHING;