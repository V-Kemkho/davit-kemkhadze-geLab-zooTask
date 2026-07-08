interface Animal {
    name: string;
    age: number;
    species: string;
    sound: string;
}

class Zoo<T extends Animal>  {
    private animals: T[] = [];

    add(animal: T): void {
        this.animals.push(animal);
        console.log(`New Animal added :  ${animal.name}`)
    }

    remove(name: string): void {
        const index = this.animals.findIndex(animal => animal.name === name);

        if (index !== -1) {
            const removedAnimal = this.animals[index];
            if (removedAnimal) {
                console.log(`Animal ${removedAnimal.name} has been removed from the zoo`);
            }
            this.animals.splice(index, 1);
        } else {
            console.log(`Animal not found`);
        }
    }
    display(): void {
        if (this.animals.length === 0) {
            console.log('No animals in the Zoo');
            return;
        }
        this.animals.forEach(animal => {
            console.log(`Name: ${animal.name}, Species: ${animal.species}, Age : ${animal.age}`);
        });
    }
    makeSound(): void {
        this.animals.forEach(animal =>console.log(animal.sound))
    }
}