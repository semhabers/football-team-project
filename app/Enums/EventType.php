<?php

namespace App\Enums;

enum EventType: string
{
    case GOAL = 'goal';
    case YELLOWCARD = 'yellowcard';
    case REDCARD = 'redcard';

}
