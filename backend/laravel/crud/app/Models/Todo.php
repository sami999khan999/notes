<?php


namespace App\Models;


use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;


class Todo extends Model
{
use HasFactory;


public $incrementing = false; // because we use uuid
protected $keyType = 'string';


protected $fillable = ['id', 'title', 'description', 'completed'];


protected static function boot()
{
parent::boot();


static::creating(function ($model) {
if (empty($model->id)) {
$model->id = (string) Str::uuid();
}
});
}
}