<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Actions\CreateUser;
use Illuminate\Database\Seeder;

use function now;

final class UserSeeder extends Seeder
{
    public function __construct(
        private readonly CreateUser $createUser
    ) {}

    public function run(): void
    {

        $this->createUser->handle(
            attributes: [
                'name' => 'Francisco Barrento',
                'email' => 'francisco.barrento@gmail.com',
                'email_verified_at' => now(),
            ],
            password: 'password'
        );

        $this->createUser->handle(
            attributes: [
                'name' => 'Sónia Correia',
                'email' => 'user.with.household@kasana.app',
                'email_verified_at' => now(),
            ],
            password: 'password'
        );

        $this->createUser->handle(
            attributes: [
                'name' => 'Catarina Barrento',
                'email' => 'catarina.barrento@gmail.com',
                'email_verified_at' => now(),
            ],
            password: 'password'
        );

        $this->createUser->handle(
            attributes: [
                'name' => 'Beatriz Barrento',
                'email' => 'beatriz.barrento@gmail.com',
                'email_verified_at' => now(),
            ],
            password: 'password'
        );

    }
}
