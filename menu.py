drinks = ["chocolate", "coffee", "decaf"]
flavors = ["caramel"]
toppings = ["chocolate", "cinnamon", "caramel", "vanilla", "peppermint", "raspberry", "plain"]
print ("Nel's Coffee Shop drinks")
print("-----------------------")

i = 1
for d in drinks: 
    print (1, d)
    i = i + 1

drink = input("Choose your drink: ")

print ("Nel's Coffee Shop flavors")
print ("-------------------")

i=1
for f in flavors:
    print(i, f)
    i = i + 1
flavor = input("Choose your flavor: ")

print ("--------------------")
i = 1
for f in flavors:
    print (i, f)
    i = i + 1

flavor = input ("Choose your flavor: ")

print ("Nel's Coffee Shop toppings")
print("---------------------")

i = 1
for t in toppings:
    print(1, t)
    i = i + 1
topping = input ("Choose your topping: ")

print("Here is your order: ") 
print("Main product: ", drinks [int(drink) - 1])
print("Flavor: ", flavors [int(flavor) - 1])
print("Topping: ", toppings [int (topping) - 1])
print("Thanks for your order!")