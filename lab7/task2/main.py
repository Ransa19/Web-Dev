from models import Dog, Cat

def main():
    my_dog = Dog(name="Buddy", age=3, breed="Golden Retriever")
    my_cat = Cat(name="Luna", age=2, color="White")

    animals = [my_dog, my_cat]

    print("--- Animal List Demonstration ---")
    for animal in animals:
        print(animal) 
        
        print(f"Description: {animal.describe()}")
        
        print(f"Sound: {animal.make_sound()}")
        
        if isinstance(animal, Dog):
            print(f"Unique action: {animal.fetch()}")
        elif isinstance(animal, Cat):
            print(f"Unique action: {animal.scratch()}")
        
        print("-" * 30)

if __name__ == "__main__":
    main()